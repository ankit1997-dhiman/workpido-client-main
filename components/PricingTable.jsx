"use client";
import {
  Box,
  Table,
  TableContainer,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Editable,
  EditablePreview,
  EditableInput,
  HStack,
  Button,
  Text,
  Tfoot,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

const EditableData = ({ defaultValue, onChange, isViewOnly }) => {
  const [data, setData] = useState(defaultValue);

  console.log(99, "is view", isViewOnly);

  const handleChange = (value) => {
    setData(value);
  };

  return (
    <>
      {isViewOnly ? (
        <Text>{defaultValue}</Text>
      ) : (
        <Editable
          value={data}
          onChange={(value) => handleChange(value)}
          w={"full"}
          onBlur={() => onChange(data)}
        >
          <EditablePreview w={"full"} />
          <EditableInput w={"full"} />
        </Editable>
      )}
    </>
  );
};

const PricingTable = ({ data, totalPlans, size, onUpdate, isViewOnly }) => {
  const [tableData, setTableData] = useState(null);

  useEffect(() => {
    if (totalPlans != tableData?.plans?.length) {
      console.log(new Array(totalPlans).fill("Your Plan Name"));
      setTableData({
        plans: new Array(totalPlans).fill("Your Plan Name"),
        attributes: ["Attribute Name"],
        data: {
          "Attribute Name": new Array(totalPlans).fill("Value"),
        },
        price: new Array(totalPlans).fill("Enter the Price"),
      });
    }
  }, [data, totalPlans]);

  useEffect(() => {
    if (data != null) {
      setTableData(data);
    }
  }, [data]);

  function handleDataUpdate({
    propertyToUpdate,
    index,
    data,
    parentAttribute,
  }) {
    // Make a copy of the current tableData
    const updatedTableData = { ...tableData };
    console.log("Property To Update ", propertyToUpdate);

    if (propertyToUpdate !== "data") {
      // Ensure that the propertyToUpdate exists in the updatedTableData
      if (!updatedTableData[propertyToUpdate]) {
        updatedTableData[propertyToUpdate] = [];
      }

      const existingAttributeName = tableData.attributes[index];

      if (propertyToUpdate == "attributes" && existingAttributeName != data) {
        let existingData = tableData.data[existingAttributeName];
        updatedTableData.data[data] = existingData;
        delete updatedTableData.data[existingAttributeName];
      }

      // Ensure that the index is within bounds
      if (index >= 0 && index < updatedTableData[propertyToUpdate].length) {
        updatedTableData[propertyToUpdate][index] = data;
      }
    } else {
      // Ensure that the parentAttribute exists in the updatedTableData.data
      if (!updatedTableData.data[parentAttribute]) {
        updatedTableData.data[parentAttribute] = [];
      }

      // Ensure that the index is within bounds
      if (index >= 0 && index < updatedTableData.data[parentAttribute].length) {
        updatedTableData.data[parentAttribute][index] = data;
      }
    }

    // Log the updates to ensure that data is being modified correctly
    console.log("Updated Data:");
    console.log(updatedTableData);

    // Update the state with the updatedTableData
    setTableData(updatedTableData);
  }

  // function handleRowAdd(clickedAttribute) {
  //   // If no specific attribute is provided, add a row at the end
  //   if (!clickedAttribute) {
  //     const newAttribute = `NewAttribute_${Date.now()}`; // Generates a unique name
  //     const dummyValues = new Array(tableData.plans.length).fill("DummyValue");

  //     // Create a copy of the existing tableData
  //     const updatedTableData = { ...tableData };

  //     // Insert the new attribute and its corresponding data at the end in the copy
  //     updatedTableData.attributes.push(newAttribute);
  //     updatedTableData.data[newAttribute] = [...dummyValues];

  //     // Set the updated tableData state
  //     setTableData(updatedTableData);
  //     return;
  //   }

  //   // Find the index of the clicked attribute
  //   const attributeIndex = tableData.attributes.indexOf(clickedAttribute);

  //   if (attributeIndex !== -1) {
  //     // Create a new attribute with a unique name and an array of dummy values
  //     const newAttribute = `NewAttribute_${Date.now()}`; // Generates a unique name
  //     const dummyValues = new Array(tableData.plans.length).fill("DummyValue");

  //     // Create a copy of the existing tableData
  //     const updatedTableData = { ...tableData };

  //     // Insert the new attribute and its corresponding data right after the clicked attribute in the copy
  //     updatedTableData.attributes.splice(attributeIndex + 1, 0, newAttribute);
  //     updatedTableData.data[newAttribute] = [...dummyValues];

  //     // Set the updated tableData state
  //     setTableData(updatedTableData);
  //   }
  // }
  function handleRowAdd(clickedAttribute) {
    setTableData((prev) => {
      const newAttribute = `NewAttribute_${Date.now()}`;
      const dummyValues = Array(prev.plans.length).fill("DummyValue");

      const insertIndex = clickedAttribute
        ? prev.attributes.indexOf(clickedAttribute) + 1
        : prev.attributes.length;

      // If clickedAttribute is provided but not found, do nothing
      if (clickedAttribute && insertIndex === 0) return prev;

      return {
        ...prev,
        attributes: [
          ...prev.attributes.slice(0, insertIndex),
          newAttribute,
          ...prev.attributes.slice(insertIndex),
        ],
        data: {
          ...prev.data,
          [newAttribute]: dummyValues,
        },
        // price: {
        //   ...prev.price,
        //   [newAttribute]: dummyValues,
        // },
      };
    });
  }

  function handleRowDelete(attributeToDelete) {
    // Create a copy of the existing tableData
    const updatedTableData = { ...tableData };

    // Find the index of the attribute to delete
    const attributeIndex =
      updatedTableData.attributes.indexOf(attributeToDelete);

    // Remove the attribute and its corresponding data from the copy
    updatedTableData.attributes.splice(attributeIndex, 1);
    delete updatedTableData.data[attributeToDelete];

    // Set the updated tableData state
    setTableData(updatedTableData);
  }

  useEffect(() => {
    onUpdate(tableData);
  }, [tableData]);

  return (
    <>
      <Box>
        <TableContainer border={"1px"} borderColor={"#e2e2e2"} roundedTop={6}>
          <Table size={size || "md"}>
            <Thead bgColor={"#f6f6f6"}>
              <Tr>
                <Th borderRight={"1px"} py={6} color={"#000"}>
                  #
                </Th>
                {tableData?.plans?.map((data, key) => (
                  <Th borderRight={"1px"} key={key} py={6} color={"#000"}>
                    <EditableData
                      isViewOnly={isViewOnly}
                      defaultValue={data}
                      onChange={(data) =>
                        handleDataUpdate({
                          propertyToUpdate: "plans",
                          index: key,
                          data: data,
                        })
                      }
                    />
                  </Th>
                ))}
              </Tr>
            </Thead>

            <Tbody>
              {tableData?.attributes?.map((attribute, i) => (
                <Tr key={i}>
                  <Td borderRight={"1px"}>
                    <EditableData
                      isViewOnly={isViewOnly}
                      defaultValue={attribute}
                      onChange={(data) =>
                        handleDataUpdate({
                          propertyToUpdate: "attributes",
                          index: i,
                          data: data,
                        })
                      }
                    />
                  </Td>

                  {tableData?.data[attribute]?.map((data, key) => (
                    <Td borderRight={"1px"} key={key}>
                      <EditableData
                        isViewOnly={isViewOnly}
                        defaultValue={data ?? ""}
                        onChange={(data) =>
                          handleDataUpdate({
                            propertyToUpdate: "data",
                            index: key,
                            data: data,
                            parentAttribute: attribute,
                          })
                        }
                      />
                    </Td>
                  ))}
                </Tr>
              ))}
            </Tbody>
            <Tfoot bgColor="#f6f6f6">
              <Tr>
                <Th borderRight="1px" fontWeight="bold">
                  Price
                </Th>

                {tableData?.price?.map((data, key) => (
                  <Th borderRight={"1px"} key={key} py={6} color={"#000"}>
                    <EditableData
                      isViewOnly={isViewOnly}
                      defaultValue={data}
                      onChange={(data) =>
                        handleDataUpdate({
                          propertyToUpdate: "price",
                          index: key,
                          data: data,
                        })
                      }
                    />
                  </Th>
                ))}
              </Tr>
            </Tfoot>
          </Table>
        </TableContainer>
        {isViewOnly ? null : (
          <>
            <HStack justifyContent={"flex-end"} py={4}>
              <Button
                colorScheme="red"
                fontWeight={"medium"}
                fontSize={"sm"}
                onClick={() =>
                  handleRowDelete(
                    tableData?.attributes[tableData?.attributes?.length - 1]
                  )
                }
              >
                Delete Last Row
              </Button>
              <Button
                colorScheme="whatsapp"
                fontWeight={"medium"}
                onClick={() => handleRowAdd()}
                // fontSize={"sm"}
                className="bg-black"
              >
                Add New Row
              </Button>
            </HStack>
          </>
        )}
      </Box>
    </>
  );
};

export default PricingTable;
